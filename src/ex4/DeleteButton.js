function DeleteButton({ onDelete }) {
  return (
    <button onClick={onDelete} style={styles.button}>
      Supprimer
    </button>
  );
}

const styles = {
  button: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
    marginTop: "10px"
  }
};

export default DeleteButton;
