const { validateStudent } = require("../app");
test("accepte un étudiant avec des données valides", () => {
	const result = validateStudent("Sara Amrani", "sara@example.com");
expect(result.valid).toBe(true);
});
test("refuse un nom vide", () => {
    const result = validateStudent("", "sara@example.com");
    expect(result.valid).toBe(false);
});
test("refuse un e-mail incorrect", () => {
   const result = validateStudent("Sara", "sara-example.com");
   expect(result.valid).toBe(false);
});
test("accepte les espaces autour des valeurs", () => {
    const result = validateStudent(" Sara ", " sara@example.com ");
    expect(result.valid).toBe(true);
});