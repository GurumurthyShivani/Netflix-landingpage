import './TrendingNew.css'
import one from '../../assets/trending/one.webp';
import two from '../../assets/trending/two.webp';
import three from '../../assets/trending/three.webp';
import four from '../../assets/trending/four.webp';
import five from '../../assets/trending/five.webp';
import six from '../../assets/trending/six.webp';
import seven from '../../assets/trending/seven.webp';
import eight from '../../assets/trending/eight.webp';
import nine from '../../assets/trending/nine.webp';
import ten from '../../assets/trending/ten.webp';


export default function TrendingNew(){
    var values = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
    var data =  {
        one:one, two:two, three:three, four:four, five:five, six:six, seven:seven, eight:eight, nine:nine, ten:ten
    }
    var nextIncrement = 0;
    var handleNextClick = () => {
        nextIncrement += -80;
        document.querySelector(".sliderTrack").style.transform = 'translateX(' +nextIncrement+'px)';
    }
    var handlePrevClick = () => {
        nextIncrement += +80;
        document.querySelector(".sliderTrack").style.transform = 'translateX(' +nextIncrement+'px)';
    }
    return(
        <div className="trending-new">
            <h1>Trending Now</h1>
            <div className='prevbtn' onClick={handlePrevClick}>&lt;</div>
            <div className='trendingslider'>
               <div className='sliderContainer'>
                    <div className='sliderTrack'>
                        {
                        values.map((item, index) => (
                                <img className='dimentions' src={data[item]} key={index} />
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className='nextbtn' onClick={handleNextClick}>&gt;</div>
        </div>

    );
}   