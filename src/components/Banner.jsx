import banner from '../img/Layer01.png';

export default function Banner() {
  return (
    <section className='container banner'>
        <div className='banner_image'>
            <img src={banner} alt="banner" />
        </div>
        <div className='banner_content'>
            <h1>Реплики картин от <span>Ink. House</span></h1>
            <p>Высокое качество отрисовки на плотной бумаге или льняном холсте. Редкие произведения, доступные цены.</p>
            <button>Продукция</button>
        </div>
    </section>
  )
}
