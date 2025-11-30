from datetime import datetime
from .ocean_data import OceanDataService

class RiskEngine:
    """
    Core logic for calculating Biofouling Risk Score (BRS).
    Combines operational data (vessel speed, idle time) with environmental data (SST, Biomass).
    """
    
    def __init__(self):
        self.ocean_service = OceanDataService()

    def calculate_risk(self, vessel_data: dict, route_points: list) -> dict:
        """
        Calculates the cumulative risk for a specific vessel on a specific route.
        """
        total_risk_score = 0.0
        accumulated_biomass = 0.0
        fuel_penalty_total = 0.0
        
        # Coefficients calibrated from literature (IMO GloFouling / NORMAM-401)
        TEMP_COEFF = 1.5  # Growth rate doubles every 10C (Q10 rule)
        BIOMASS_COEFF = 2.0 # Direct correlation with nutrient availability
        IDLE_PENALTY = 5.0 # Risk increases drastically when static
        SPEED_MITIGATION = 0.8 # High speeds prevent settlement
        
        analysis_log = []

        for point in route_points:
            lat = point['lat']
            lon = point['lon']
            speed = point.get('speed', 14.0) # knots
            duration_hours = point.get('duration', 24.0)
            
            # 1. Get Environmental Data
            env_data = self.ocean_service.get_environmental_conditions(lat, lon)
            sst = env_data['sea_surface_temperature']
            biomass = env_data['biomass_index']
            
            # 2. Calculate Growth Factor (Biological Potential)
            # Optimal growth usually between 20C and 30C
            temp_factor = max(0, (sst - 5) / 25.0) * TEMP_COEFF
            bio_factor = (biomass / 100.0) * BIOMASS_COEFF
            
            growth_potential = temp_factor * bio_factor
            
            # 3. Calculate Settlement Factor (Operational)
            # If speed < 3 knots, settlement is very likely
            if speed < 3.0:
                settlement_factor = IDLE_PENALTY
            else:
                # Exponential decay of settlement risk with speed
                settlement_factor = max(0.1, IDLE_PENALTY * (0.5 ** (speed / 5.0)))
            
            # 4. Instantaneous Risk Increment
            hourly_risk = growth_potential * settlement_factor
            segment_risk = hourly_risk * duration_hours
            
            total_risk_score += segment_risk
            
            # 5. Calculate Fuel Penalty (Hydrodynamic Drag)
            # Simple power law model: Drag ~ Risk^1.5
            # 100 Risk Points ~= 10% added resistance
            current_drag_increase = (total_risk_score / 1000.0) ** 1.5
            base_consumption = 40.0 # tons/day for Suezmax
            fuel_penalty = base_consumption * (duration_hours/24.0) * current_drag_increase
            fuel_penalty_total += fuel_penalty
            
            analysis_log.append({
                "lat": lat,
                "lon": lon,
                "sst": sst,
                "biomass": biomass,
                "segment_risk": round(segment_risk, 2),
                "cumulative_risk": round(total_risk_score, 2),
                "fuel_penalty_tons": round(fuel_penalty, 3)
            })

        # Normalize Risk Score to 0-100 scale for UI
        # Assuming 5000 raw points is "Critical" (100%)
        normalized_risk = min(100.0, (total_risk_score / 5000.0) * 100.0)
        
        # Calculate CO2 Emissions (3.114 tons CO2 per ton HFO)
        co2_emissions = fuel_penalty_total * 3.114

        return {
            "vessel_id": vessel_data.get('id'),
            "risk_score": round(normalized_risk, 1),
            "risk_level": self._get_risk_level(normalized_risk),
            "fuel_extra_cost_usd": round(fuel_penalty_total * 600.0, 2), # Assuming $600/ton HFO
            "co2_extra_tons": round(co2_emissions, 2),
            "environmental_factors": {
                "avg_sst": sum(p['sst'] for p in analysis_log) / len(analysis_log),
                "avg_biomass": sum(p['biomass'] for p in analysis_log) / len(analysis_log)
            },
            "route_analysis": analysis_log
        }

    def _get_risk_level(self, score: float) -> str:
        if score < 20: return "Baixo"
        if score < 50: return "Moderado"
        if score < 80: return "Alto"
        return "Crítico"
