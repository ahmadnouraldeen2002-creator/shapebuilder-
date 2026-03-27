import { useEffect, useState } from "react";

/* Formulaire d'ajout d'une forme */
function FormeForm({ onSubmit, allowedShapes }) {
  const [type, setType] = useState("rectangle");
  const [formData, setFormData] = useState({
    largeur: "",
    hauteur: "",
    cote: "",
    rayon: "",
    coteA: "",
    coteB: "",
    coteC: "",
  });

  useEffect(() => {
    if (allowedShapes && allowedShapes.length > 0 && !allowedShapes.includes(type)) {
      setType(allowedShapes[0]);
    }
  }, [allowedShapes, type]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const construirePayload = () => {
    if (type === "rectangle") {
      return {
        type: "rectangle",
        largeur: Number(formData.largeur),
        hauteur: Number(formData.hauteur),
      };
    }

    if (type === "carre") {
      return {
        type: "carre",
        cote: Number(formData.cote),
      };
    }

    if (type === "cercle") {
      return {
        type: "cercle",
        rayon: Number(formData.rayon),
      };
    }

    if (type === "triangle") {
      return {
        type: "triangle",
        coteA: Number(formData.coteA),
        coteB: Number(formData.coteB),
        coteC: Number(formData.coteC),
      };
    }

    return null;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = construirePayload();
    onSubmit(payload);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Ajouter une forme</h2>

      <label>Type</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        {allowedShapes.includes("rectangle") && (
          <option value="rectangle">Rectangle</option>
        )}

        {allowedShapes.includes("carre") && (
          <option value="carre">Carré</option>
        )}

        {allowedShapes.includes("cercle") && (
          <option value="cercle">Cercle</option>
        )}

        {allowedShapes.includes("triangle") && (
          <option value="triangle">Triangle</option>
        )}
      </select>

      {type === "rectangle" && (
        <>
          <label>Largeur</label>
          <input
            type="number"
            name="largeur"
            value={formData.largeur}
            onChange={handleChange}
            required
          />

          <label>Hauteur</label>
          <input
            type="number"
            name="hauteur"
            value={formData.hauteur}
            onChange={handleChange}
            required
          />
        </>
      )}

      {type === "carre" && (
        <>
          <label>Côté</label>
          <input
            type="number"
            name="cote"
            value={formData.cote}
            onChange={handleChange}
            required
          />
        </>
      )}

      {type === "cercle" && (
        <>
          <label>Rayon</label>
          <input
            type="number"
            name="rayon"
            value={formData.rayon}
            onChange={handleChange}
            required
          />
        </>
      )}

      {type === "triangle" && (
        <>
          <label>Côté A</label>
          <input
            type="number"
            name="coteA"
            value={formData.coteA}
            onChange={handleChange}
            required
          />

          <label>Côté B</label>
          <input
            type="number"
            name="coteB"
            value={formData.coteB}
            onChange={handleChange}
            required
          />

          <label>Côté C</label>
          <input
            type="number"
            name="coteC"
            value={formData.coteC}
            onChange={handleChange}
            required
          />
        </>
      )}

      <button type="submit" className="button">
        Ajouter
      </button>
    </form>
  );
}

export default FormeForm;