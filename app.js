function validateStudent(name, email) {
	const cleanName = String(name || "").trim();
	const cleanEmail = String(email || "").trim();
		if (!cleanName || !cleanEmail) {
			return { valid: false, message: "Tous les champs sont obligatoires." };
		}
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailPattern.test(cleanEmail)) {
		return { valid: false, message: "Adresse e-mail invalide." };
	}
	
		return { valid: true, message: "Étudiant valide." };
}
// Rend la fonction accessible au navigateur et à Jest.
		if (typeof module !== "undefined" && module.exports) {
			module.exports = { validateStudent };
}