const menuSections = [
  {
    id: "entrantes",
    label: "Entrantes",
    title: "Para empezar",
    note: "Bocados especiales para abrir la cena.",
    items: [
      ["Twister de vieira al cava", "4 unidades", "5,00 €"],
      ["Brocheta de gambón con algas", "1 unidad", "3,50 €"],
      ["Torpedo de langostino", "4 unidades", "5,00 €"],
      ["Ensalada especial con queso de cabra", "", "5,50 €"],
      ["Vieira con langostino", "", "5,50 €"],
    ],
  },
  {
    id: "principal",
    label: "Principal",
    title: "Plato fuerte",
    note: "Todos los platos van acompañados de guarnición.",
    items: [
      ["Confit de pato", "", "12,00 €"],
      ["Carrillada de ternera con salsa de boletus", "", "12,00 €"],
      ["Codillo asado a baja temperatura con salsa", "", "12,00 €"],
      ["Salmón a las finas hierbas", "", "12,00 €"],
    ],
  },
  {
    id: "postres",
    label: "Postres",
    title: "Un final dulce",
    note: "El broche perfecto para una noche especial.",
    items: [
      ["Tarro de chocolate Kinder", "", "4,50 €"],
      ["Tarro de carrot cake", "", "4,50 €"],
    ],
  },
];

export default function ChristmasMenuSlider() {
  return (
    <section className="christmas-menu-complete" aria-label="Menú completo de Navidad">
      <div className="christmas-menu-complete-heading">
        <p className="christmas-kicker">Menú de Navidad</p>
        <h2>Una cena para recordar</h2>
        <p>Elige tus favoritos y celebra con Rustibó.</p>
      </div>

      <div className="christmas-menu-sections">
        {menuSections.map((section, index) => (
          <section className="christmas-menu-section" key={section.id} aria-labelledby={`christmas-${section.id}`}>
            <div className="christmas-menu-section-heading">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{section.label}</p>
                <h3 id={`christmas-${section.id}`}>{section.title}</h3>
              </div>
            </div>
            <div className="christmas-menu-items">
              {section.items.map(([name, detail, price]) => (
                <div className="christmas-menu-item" key={`${name}-${price}`}>
                  <div>
                    <strong>{name}</strong>
                    {detail ? <span>{detail}</span> : null}
                  </div>
                  <span className="christmas-menu-dots" aria-hidden="true" />
                  <b>{price}</b>
                </div>
              ))}
            </div>
            <p className="christmas-slide-note">{section.note}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
