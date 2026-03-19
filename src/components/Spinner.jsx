const Spinner = ({ text = "Processing..." }) => {
  return (
    <div style={{ marginTop: "15px", textAlign: "center" }}>
      <div className="spinner"></div>
      <p style={{ marginTop: "10px" }}>{text}</p>
    </div>
  );
};

export default Spinner;