import React from 'react';
import './Weather.css'

function Weather() {
  return (
    <div>
      <section>
        <div className='search'>
          <input type="text" placeholder='Search cities' />
          <button>Search</button>
        </div>

        <div className='temp-show'>
          <h1 className='temperature'>°C</h1>
          <h3 className='temp-season'>Rainy</h3>
          <h2 className='City'>City name</h2>
          <h3 className='Date'>Date</h3>
        </div>

        <section className='temp-details'>
          <div>
            <div>
              <p><img src="" />wind</p>
              <p></p>
            </div>
            <div>
              <p><img src="" />Humidity</p>
              <p></p>
            </div>
            <div>
              <p><img src="" />Visibility</p>
              <p></p>
            </div>
          </div>

          <br />

          <div>
            <div>
              <p><img src="" />Pressure</p>
              <p></p>
            </div>

            <div>
              <p><img src="" />UV index</p>
              <p></p>
            </div>

            <div>
              <p><img src="" />Dew Point</p>
              <p></p>
            </div>
          </div>
        </section>
      </section>


    </div>
  )
}

export default Weather