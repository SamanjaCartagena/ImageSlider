import logo from './logo.svg';
import './App.css';
import image1 from '../src/assets/image-1.jpg';
import image2 from '../src/assets/image-2.jpg';
import image3 from '../src/assets/image-3.jpg';
import image4 from '../src/assets/image-4.jpg';
import image5 from '../src/assets/image-5.jpg';
import ImageSlider from './components/ImageSlider';

function App() {
  const slides = [
    { url: 'https://www.livehome3d.com/assets/img/articles/design-house/how-to-design-a-house.jpg', title: 'Slide 1' },
    { url: 'https://hips.hearstapps.com/hmg-prod/images/west-virginia-gray-cottage-64dd6bb056057.jpg', title: 'Slide 2' },
    { url: 'https://usvintagewood.com/wp-content/uploads/2021/05/image1-1024x683.jpg', title: 'Slide 3' },
    { url: 'https://saterdesign.com/cdn/shop/files/9024-Main-Image_1600x.jpg?v=1744743942', title: 'Slide 4' },
    { url: 'https://www.houseplans.net/news/wp-content/uploads/2023/07/57260-768.jpeg', title: 'Slide 5' },
  ];

  const containerStyles = {
    width: '500px',
    height: '400px',
    margin: '0 auto',
    position:'center'
  };
  return (
    <div className="App">
      <div style={containerStyles}>
     <ImageSlider slides={slides}/>
      </div>
    </div>
  );
}

export default App;
