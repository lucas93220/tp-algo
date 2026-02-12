function deleteElement(liste, index) {
  return liste.filter((_, i) => i !== index);
}

export default deleteElement;
