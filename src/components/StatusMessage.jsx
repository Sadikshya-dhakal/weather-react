function StatusMessage({ type, message }) {

  return (
    <h2 className={type}>
      {message}
    </h2>
  );
}

export default StatusMessage;