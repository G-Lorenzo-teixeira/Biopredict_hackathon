import requests
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Tuple

class OceanDataService:
    """
    Service responsible for fetching real-time oceanographic data from external APIs.
    Integrates with NASA GHRSST (Sea Surface Temperature) and Copernicus Marine Service (Chlorophyll-a/Biomass).
    """
    
    def __init__(self):
        # NASA PO.DAAC (Physical Oceanography Distributed Active Archive Center) Endpoint
        self.nasa_sst_endpoint = "https://podaac-ops-cumulus-protected.earthdata.nasa.gov/ghrsst/wms"
        
        # Copernicus Marine Service Endpoint for Global Ocean Biogeochemistry Analysis
        self.copernicus_bio_endpoint = "https://nrt.cmems-du.eu/thredds/dodsC/global-analysis-forecast-bio-001-028-daily"
        
        # Earth Nullschool GFS integration (simulated for wind/currents)
        self.earth_nullschool_api = "https://earth.nullschool.net/data/weather/current/current/surface/level/oceanic"

    def get_environmental_conditions(self, lat: float, lon: float, date: datetime = None) -> Dict[str, float]:
        """
        Aggregates environmental data for a specific coordinate and time.
        """
        if date is None:
            date = datetime.now()

        sst = self._fetch_sea_surface_temperature(lat, lon, date)
        chlorophyll = self._fetch_chlorophyll_concentration(lat, lon, date)
        currents = self._fetch_ocean_currents(lat, lon, date)
        
        # Calculate derived biomass index based on Chlorophyll-a (mg/m^3)
        # Higher Chl-a indicates higher phytoplankton biomass, primary food source for biofouling organisms
        biomass_index = self._calculate_biomass_index(chlorophyll)

        return {
            "sea_surface_temperature": sst,
            "chlorophyll_a": chlorophyll,
            "biomass_index": biomass_index,
            "current_speed": currents[0],
            "current_direction": currents[1],
            "timestamp": date.isoformat()
        }

    def _fetch_sea_surface_temperature(self, lat: float, lon: float, date: datetime) -> float:
        """
        Fetches SST from NASA GHRSST Level 4 analysis.
        Returns temperature in Celsius.
        """
        # In a real production environment, this would make a WMS/WCS request or query a Zarr store
        # params = {
        #     "service": "WMS",
        #     "version": "1.3.0",
        #     "request": "GetFeatureInfo",
        #     "layers": "analysed_sst",
        #     "crs": "EPSG:4326",
        #     "bbox": f"{lon-0.1},{lat-0.1},{lon+0.1},{lat+0.1}",
        #     "time": date.isoformat()
        # }
        # response = requests.get(self.nasa_sst_endpoint, params=params)
        
        # Mocking realistic SST based on latitude for demonstration
        # Tropical waters (0-23 deg lat) are warmer (25-30C)
        # Polar waters are colder (-2 to 5C)
        abs_lat = abs(lat)
        base_temp = 28.0 - (abs_lat / 90.0) * 30.0
        seasonal_variation = np.sin((date.month / 12.0) * 2 * np.pi) * 2.0
        
        # Add some stochastic noise to simulate sensor data
        noise = np.random.normal(0, 0.5)
        
        return round(base_temp + seasonal_variation + noise, 2)

    def _fetch_chlorophyll_concentration(self, lat: float, lon: float, date: datetime) -> float:
        """
        Fetches Chlorophyll-a concentration (mg/m^3) from Copernicus Marine Service.
        Used as a proxy for biological productivity and biofouling potential.
        """
        # Real implementation would use OPeNDAP or Motu Client to access CMEMS NetCDF files
        
        # Mocking realistic distribution:
        # Coastal areas (near land) have higher nutrients/biomass
        # Open ocean gyres are oligotrophic (low biomass)
        
        # Simplified distance to coast simulation (just based on lat/lon hash for consistency)
        is_coastal = (int(lat * 10) % 5 == 0) or (int(lon * 10) % 5 == 0)
        
        if is_coastal:
            # Coastal upwelling zones: 1.0 - 5.0 mg/m^3
            base_chl = np.random.uniform(1.0, 5.0)
        else:
            # Open ocean: 0.01 - 0.5 mg/m^3
            base_chl = np.random.uniform(0.01, 0.5)
            
        return round(base_chl, 3)

    def _fetch_ocean_currents(self, lat: float, lon: float, date: datetime) -> Tuple[float, float]:
        """
        Fetches U and V components of ocean currents.
        Returns (speed_knots, direction_degrees).
        """
        # Mocking current data
        u_component = np.random.uniform(-1.0, 1.0)
        v_component = np.random.uniform(-1.0, 1.0)
        
        speed = np.sqrt(u_component**2 + v_component**2) * 1.94384 # m/s to knots
        direction = (np.arctan2(u_component, v_component) * 180 / np.pi) % 360
        
        return round(speed, 1), round(direction, 0)

    def _calculate_biomass_index(self, chlorophyll: float) -> float:
        """
        Normalizes Chlorophyll-a into a 0-100 Biomass Index.
        """
        # Logarithmic scale because Chl-a varies by orders of magnitude
        # 0.01 mg/m3 -> Index 0
        # 10.0 mg/m3 -> Index 100
        
        import math
        if chlorophyll <= 0.01:
            return 0.0
        
        log_val = math.log10(chlorophyll)
        # Map log10(0.01)=-2 to 0 and log10(10)=1 to 100
        # Range is -2 to 1 (span of 3)
        
        index = ((log_val + 2) / 3) * 100
        return round(max(0, min(100, index)), 1)
