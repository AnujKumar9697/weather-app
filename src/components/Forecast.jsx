export default function Forecast({ daily }) {
  return (
    <div style={{
      marginTop: "30px",
      padding: "20px",
      background: "#f8faff",
      borderRadius: "16px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    }}>
      <h2>7-Day Forecast</h2>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
    gap: "10px",
     marginTop: "15px"
  }}
>
 
        {daily.slice(1, 8).map((day) => {
          const date = new Date(day.dt * 1000);
          const icon = day.weather[0].icon;

          return (
            <div key={day.dt} style={{
              background: "white",
              padding: "10px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
            }}>
              <p>{date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
              <img 
                src={`https://openweathermap.org/img/wn/${icon}.png`} 
                alt=""
              />
              <p style={{ fontSize: "14px" }}>
                {Math.round(day.temp.max)}° / {Math.round(day.temp.min)}°
              </p>
              <p style={{ fontSize: "12px", color: "#666" }}>
                {day.weather[0].main}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
