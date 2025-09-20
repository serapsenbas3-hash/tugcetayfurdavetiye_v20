import Link from 'next/link'
export default function Home(){
  return (
    <div className="page hero">
      <div className="bg" style={{backgroundImage:"url('/ahlar-koprusu.png')"}}></div>
      <div className="content">
        <h1 className="names"><i>Tuğçe <span>&</span> Tayfur</i></h1>
        <p className="lead"><i>Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.</i></p>
        <p className="hint">Detaylar için aşağı kaydırınız.</p>
        <Link href="/details"><a className="btn">Detaylar</a></Link>
      </div>
    </div>
  )
}
