import React, { useEffect, useState } from 'react';
import api from '../api';

const ItemApi = () => {
	const [items, setItems] = useState([]);
	const [form, setForm] = useState({ name: '', price: '', quantity: '' });
	const [loading, setLoading] = useState(false);

	const fetchItems = async () => {
		setLoading(true);
		try {
			const res = await api.get('/items');
			setItems(res.data || []);
		} catch (err) {
			console.error('Failed to fetch items', err);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchItems();
	}, []);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((s) => ({ ...s, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!form.name || !form.price || !form.quantity) return;
		try {
			const payload = { name: form.name, price: parseFloat(form.price), quantity: parseInt(form.quantity, 10) };
			const res = await api.post('/items', payload);
			setItems((prev) => [...prev, res.data]);
			setForm({ name: '', price: '', quantity: '' });
		} catch (err) {
			console.error('Failed to create item', err);
		}
	};

	return (
		<div className="item-api">
			<h2>Items (API)</h2>

			<form onSubmit={handleSubmit} className="item-form">
				<input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
				<input name="price" placeholder="Price" value={form.price} onChange={handleChange} type="number" step="0.01" />
				<input name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} type="number" />
				<button type="submit">Add</button>
			</form>

			{loading ? (
				<p>Loading...</p>
			) : items.length === 0 ? (
				<p>No items</p>
			) : (
				<table>
					<thead>
						<tr>
							<th>Name</th>
							<th>Price</th>
							<th>Quantity</th>
						</tr>
					</thead>
					<tbody>
						{items.map((it, idx) => (
							<tr key={idx}>
								<td>{it.name}</td>
								<td>{it.price}</td>
								<td>{it.quantity}</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
};

export default ItemApi;

