import './App.css'
import Card from './Components/Cards/Card'
import Card2 from './Components/Cards/Card2'
import Card3 from './Components/Cards2/Cards'
import Content from './Components/Contentss/Content'
import Footer from './Components/Footers/Footer'
import Navbar from './Components/Navbars/Navbar'

function App() {
 
  return (
    <>
      <Navbar />
      <Content nama={ "Ucup" } membership={ "Platinum" } />
      <Content nama={ "Bambang" } membership={ "Gold" } />
      <Content nama={ "Budi" } membership={ "Silver" } />
      <h3>Yuk Berlangganan Membership!</h3>
      <Card 
      membership={ "Free" } 
      harga={ "$0" } 
      keterangan1={ "AI advistor for a day"}
      keterangan2={ "2 auto tracking" }
      keterangan3={ "7 Day transaction clearing" }
      keterangan4={ "24/7Customer support" }
      />
      <Card2 
      membership={ "Gold" } 
      harga={ "$150" } 
      keterangan1={ "AI advistor full time"}
      keterangan2={ "Unlimited auto tracking" }
      keterangan3={ "1 Day transaction clearing" }
      keterangan4={ "Priority customer support" }
      />
      <Card 
      membership={ "Platinum" } 
      harga={ "$180" } 
      keterangan1={ "AI advistor full time"}
      keterangan2={ "Unlimited auto tracking" }
      keterangan3={ "1 Day transaction clearing" }
      keterangan4={ "Priority customer support" }
      />
      <Footer />
      <div className="card-wrapper">
        <Card3 
        tilte={ "Free" } 
        price={ 0 } 
        benefit1={ "Gratis tanpa biaya langganan" } 
        benefit2={ "Bisa melihat katalog & update terbaru" } 
        benefit3={ "Akses dasar ki fitur utama" }
        benefit4={ "DUkungan KOmonitas" } 
        />
        <Card3 
        tilte={ "Gold" } 
        price={ 100000 }
        isPopular= { true }  
        benefit1={ "Prioritas layanan pelangganan" } 
        benefit2={ "Akses premium terpilih" } 
        benefit3={ "Promo & diskon khusus member" }
        benefit4={ "DUkungan KOmonitas diutamakan" } 
        />
        <Card3 
        tilte={ "Platinum" } 
        price={ 200000 } 
        benefit1={ "Akses penuh ke seluruh fitur utama" } 
        benefit2={ "Prioritas tertinggi support & layanan" } 
        benefit3={ "Layanan ekslusif & erly access" }
        benefit4={ "Promo dan diskon khusus member" } 
        />
        
        
      </div>
    </>
  )
}

export default App;
