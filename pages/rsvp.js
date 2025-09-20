export default function RSVP(){
  return (
    <div className="page rsvp">
      <div className="bg" style={{backgroundImage:"url('/isteme.jpg')"}}></div>
      <div className="formwrap">
        <h2>Katılım Bildirimi</h2>
        <form action="https://formsubmit.co/tt16052025@gmail.com" method="POST" className="rsvpform">
          <input type="hidden" name="_next" value="/tesekkurler" />
          <input type="hidden" name="_captcha" value="false" />
          <label>Adınız Soyadınız</label>
          <input name="Ad Soyad" required />
          <label>Katılımcı Sayısı</label>
          <input name="Katılımcı Sayısı" type="number" min="1" required />
          <button className="btn green" type="submit">Gönder</button>
        </form>
      </div>
    </div>
  )
}
