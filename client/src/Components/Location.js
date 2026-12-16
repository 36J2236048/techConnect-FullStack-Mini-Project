import {useState, useEffect} from "react";
import axios from "axios";
const Location = () => 
{
    const [ip,setIP] = useState(null); //because it's coming as an object that why we write null //holde IPaddress
    const [geoData,setGeoData] = useState(null); //hold geolocation

    //function to fetch IP address //study this in final 
    const fetchIPAddress = async () => {
        try {
        const response = await axios.get("https://api.ipify.org?format=json");
        setIP(response.data.ip);
    } catch(error) {
        console.error("Error fetching IP address:", error.message);
    }
    }

    const getGeoLocationData = async () => { //study this in final
        if (!ip) return;
        try {
            const response = await axios.get(
            `https://geo.ipify.org/api/v2/country,city?apiKey=at_kkqV86LqdOQfCvvQUyxYXDFVFzKBz&ipAddress=${ip}`
            );
            setGeoData(response.data);
            console.log("GeoLocation Data:", response.data);
        } catch (error) {
            console.error("Error fetching geolocation data:", error.message);
        }
    };

    useEffect(() => {
        fetchIPAddress();
    }, []);

    useEffect(() => {
        if (ip) {
            getGeoLocationData();
        }
    },[ip]);

    return(
        <div>
            <br />
            {ip ?<h6>IP Address:{ip}</h6>:<p>Loading IP address...</p>}
            {geoData ? (
                <div>
                    Country: {geoData.location.country}
                    <br/>
                    City: {geoData.location.city}
                    <br/>
                    Region: {geoData.location.region}
                    <br/>
                    Latitude: {geoData.location.lat}
                    <br />
                    Longitude:  {geoData.location.lng}
                </div>
            ) : (
                <p>Loading Geolocation Data...</p>
            )}
        </div>
    );

}

export default Location;