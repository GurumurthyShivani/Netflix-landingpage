import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PageHeader from './components/pageheader/PageHeader'
import MiddleBlock from './components/middleblock/MiddleBlock'
import TrendingNew from './components/trendingNew/TrendingNew'
import JoinReasons from './components/reasons/JoinReasons'
import FrequentQuestions from './components/questions/FrequentQuestions'
import PageFooter from './components/pagefooter/PageFooter'

function App() {
 
  return(
    <>
    <div className='main'>
    <div className='layer'></div>
      <div className='box1'>
        <PageHeader></PageHeader>
        <MiddleBlock></MiddleBlock>
        <div className='curve'></div>
        </div>
          <div className='box2'>
          <TrendingNew></TrendingNew>
          <JoinReasons></JoinReasons>
          <FrequentQuestions></FrequentQuestions>
          <PageFooter></PageFooter>
          </div>
        </div> 

        
        

  
  
    {/* <div style={{"min-height":'500px'}}></div> */}
    </>
  )
  
}

export default App
