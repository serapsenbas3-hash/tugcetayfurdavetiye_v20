import Link from 'next/link'
import Countdown from '../components/countdown'
export default function Details(){
  return (
    <div className="page details">
      <div className="card">
        <h2>Düğün Bilgileri</h2>
        <p><strong>Adres:</strong> Ezo Davet<br/>33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
        <p><strong>Tarih:</strong> 4 Ekim 2025 Cumartesi</p>
        <p><strong>Saat:</strong> 19:00 &nbsp;|&nbsp; <strong>Nikah:</strong> 19:15</p>
        <a className="btn green" href="https://maps.google.com/?q=Ezo+Davet+Avcılar" target="_blank" rel="noreferrer">Yol Tarifi</a>
        <Countdown target="2025-10-04T19:00:00" />
        <Link href="/rsvp"><a className="btn">Katılım Bildir</a></Link>
      </div>
    </div>
  )
}
