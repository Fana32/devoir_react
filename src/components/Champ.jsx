function Champ({ label, ...props }) {
  return (
    <label className="form-label w-100 mb-0">
      {label}
      <input className="form-control mt-1" {...props} />
    </label>
  );
}

export default Champ;
