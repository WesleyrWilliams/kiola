import { Link } from 'react-router-dom';
import './DesignStorySection.css';
import './DesignStorySection.mobile.css'

const DesignStorySection = () => {
  return (
    <section className="design-story">
      <div className='design-video'>
        <img
          src="/src/assets/PierceWardBentwoodChair-PerformanceCoastalLinenSand-ezgif.com-video-to-gif-converter (2).gif"
          className="design-gif"
          alt="Design Story"
        />
      </div>

      <h1 className='design-text'>
        <em>
          "True design flows like nature — effortless, organic, and quietly powerful. At Kiola, we craft pieces that echo the earth and speak to the soul."
        </em>
      </h1>

      <Link to="/collection">
        <button className='design-btn'>SHOP NOW</button>
      </Link>
    </section>
  );
};

export default DesignStorySection;
