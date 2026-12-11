import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Form, Spinner, Alert } from 'react-bootstrap';
import HeroStore from '../components/HeroStore';
import { supabase } from '../supabaseClient';

function KatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [kategoriFilter, setKategoriFilter] = useState('Semua');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: false });

        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((item) => {
    const matchSearch = item.nama.toLowerCase().includes(search.toLowerCase());
    const matchKategori = kategoriFilter === 'Semua' || item.kategori === kategoriFilter;
    return matchSearch && matchKategori;
  });

  return (
    <main>
      <HeroStore />

      <Container className="mb-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <h2 className="fw-bold m-0">Katalog Tas Goodie Bag</h2>
          
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              placeholder="Cari nama tas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Form.Select
              value={kategoriFilter}
              onChange={(e) => setKategoriFilter(e.target.value)}
              style={{ width: '180px' }}
            >
              <option value="Semua">Semua Bahan</option>
              <option value="Spunbond">Spunbond</option>
              <option value="Kanvas">Kanvas</option>
              <option value="Blacu">Blacu</option>
            </Form.Select>
          </div>
        </div>

        {loading && (
          <div className="text-center my-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-2">Memuat katalog produk...</p>
          </div>
        )}

        {error && <Alert variant="danger">Error: {error}</Alert>}

        {!loading && !error && (
          <Row xs={1} md={2} lg={3} className="g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((produk) => (
                <Col key={produk.id}>
                  <Card className="h-100 shadow-sm">
                    <Card.Img
                      variant="top"
                      src={produk.gambar || 'https://placehold.co/400x250?text=Goodie+Bag'}
                      alt={produk.nama}
                      style={{ height: '220px', objectFit: 'cover' }}
                    />
                    <Card.Body className="d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <Badge bg="info" text="dark">{produk.kategori}</Badge>
                        <small className="text-muted">Stok: {produk.stok}</small>
                      </div>
                      <Card.Title>{produk.nama}</Card.Title>
                      <Card.Text className="text-muted small flex-grow-1">
                        {produk.deskripsi}
                      </Card.Text>
                      <h5 className="text-success fw-bold mt-2">
                        Rp {Number(produk.harga).toLocaleString('id-ID')}
                      </h5>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            ) : (
              <Col xs={12}>
                <Alert variant="warning">Produk goodie bag belum tersedia atau tidak ditemukan.</Alert>
              </Col>
            )}
          </Row>
        )}
      </Container>
    </main>
  );
}

export default KatalogPage;