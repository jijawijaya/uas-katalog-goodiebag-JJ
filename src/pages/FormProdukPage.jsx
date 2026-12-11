import { useState, useEffect } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

function FormProdukPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    nama: '',
    kategori: 'Spunbond',
    harga: '',
    stok: '',
    deskripsi: '',
    gambar: '',
  });

  useEffect(() => {
    if (isEdit) {
      const fetchDetail = async () => {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (!error && data) {
          setFormData({
            nama: data.nama,
            kategori: data.kategori,
            harga: data.harga,
            stok: data.stok,
            deskripsi: data.deskripsi,
            gambar: data.gambar || '',
          });
        }
      };
      fetchDetail();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nama: formData.nama,
      kategori: formData.kategori,
      harga: Number(formData.harga),
      stok: Number(formData.stok),
      deskripsi: formData.deskripsi,
      gambar: formData.gambar,
    };

    if (isEdit) {
      const { error } = await supabase
        .from('products')
        .update(payload)
        .eq('id', id);

      if (error) return alert('Gagal update: ' + error.message);
    } else {
      const { error } = await supabase
        .from('products')
        .insert([payload]);

      if (error) return alert('Gagal menambah data: ' + error.message);
    }

    navigate('/kelola');
  };

  return (
    <Container className="my-5" style={{ maxWidth: '600px' }}>
      <Card className="shadow-sm">
        <Card.Body>
          <h3 className="mb-4">{isEdit ? 'Edit Produk Goodie Bag' : 'Tambah Produk Baru'}</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nama Tas Goodie Bag</Form.Label>
              <Form.Control
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Contoh: Goodie Bag Spunbond Tali 30x40"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Kategori Bahan</Form.Label>
              <Form.Select name="kategori" value={formData.kategori} onChange={handleChange}>
                <option value="Spunbond">Spunbond</option>
                <option value="Kanvas">Kanvas</option>
                <option value="Blacu">Blacu</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Harga Satuan (Rp)</Form.Label>
              <Form.Control
                type="number"
                name="harga"
                value={formData.harga}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Stok Tersedia</Form.Label>
              <Form.Control
                type="number"
                name="stok"
                value={formData.stok}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL Gambar Produk</Form.Label>
              <Form.Control
                type="url"
                name="gambar"
                value={formData.gambar}
                onChange={handleChange}
                placeholder="https://..."
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Deskripsi Produk</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="deskripsi"
                value={formData.deskripsi}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="success" type="submit">
                {isEdit ? 'Simpan Perubahan' : 'Tambah Produk'}
              </Button>
              <Button as={Link} to="/kelola" variant="secondary">
                Batal
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default FormProdukPage;