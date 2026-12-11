import { Container, Badge } from 'react-bootstrap';

function HeroStore() {
  return (
    <section className="bg-light py-5 border-bottom mb-4">
      <Container>
        <Badge bg="success" className="mb-2">UMKM Lokal & Ramah Lingkungan</Badge>
        <h1 className="display-5 fw-bold text-dark">Pusat Produksi & Grosir Tas Goodie Bag</h1>
        <p className="lead text-muted col-lg-8">
          Selamat datang di katalog resmi mitra kami! Kami menyediakan berbagai macam tas 
          goodie bag custom berbahan Spunbond, Kanvas, dan Blacu berkualitas tinggi untuk 
          kebutuhan seminar, pernikahan, promosi perusahaan, maupun belanja harian.
        </p>
        <hr className="my-3" />
        <small className="text-secondary">
          📍 Menerima pesanan satuan maupun partai besar • Sablon & Desain Custom
        </small>
      </Container>
    </section>
  );
}

export default HeroStore;