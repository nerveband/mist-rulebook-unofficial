// Clears a tool's saved data and reloads so it starts fresh.
export const startOver = (keys: string[], ask?: string) => {
	if (ask && !confirm(ask)) return;
	keys.forEach((k) => localStorage.removeItem(k));
	location.reload();
};
