import { useState, useEffect } from 'react';
import { Container, Table, Button, Spinner, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import DeleteModal from '../components/DeleteModal';
import { supabase } from '../supabaseClient';

function KelolaPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: false });

    if (!error) setProducts(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenDelete = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedProduct) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', selectedProduct.id);

    if (!error) {
      setShowModal(false);
      setSelectedProduct(null);
      fetchProducts();
    } else {
      alert('Gagal menghapus: ' + error.message);
    }
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Kelola Stok Goodie Bag</h2>
        <Button as={Link} to="/tambah" variant="primary">
          + Tambah Produk Baru
        </Button>
      </div>

      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead className="table-dark">
            <tr>
              <th>No</th>
              <th>Nama Produk</th>
              <th>Bahan</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.nama}</td>
                <td><Badge bg="secondary">{item.kategori}</Badge></td>
                <td>Rp {Number(item.harga).toLocaleString('id-ID')}</td>
                <td>{item.stok} pcs</td>
                <td>
                  <Button
                    as={Link}
                    to={`/edit/${item.id}`}
                    variant="warning"
                    size="sm"
                    className="me-2"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleOpenDelete(item)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <DeleteModal
        show={showModal}
        onHide={() => setShowModal(false)}
        onConfirm={handleConfirmDelete}
        productName={selectedProduct?.nama}
      />
    </Container>
  );
}

export default KelolaPage;