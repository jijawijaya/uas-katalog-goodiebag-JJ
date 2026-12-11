import { Modal, Button } from 'react-bootstrap';

function DeleteModal({ show, onHide, onConfirm, productName }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Konfirmasi Hapus Produk</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Apakah Anda yakin ingin menghapus produk <strong>{productName}</strong>? 
        Tindakan ini tidak dapat dibatalkan.
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Batal
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Ya, Hapus
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default DeleteModal;