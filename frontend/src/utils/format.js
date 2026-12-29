export const rupees = (amount) => `Rs ${Number(amount).toLocaleString('en-PK')}`;
export const formatDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
