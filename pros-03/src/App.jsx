import React from 'react'
import Card from './component/Card';

const App = () => {
  return (
    <div className='parent'>
     

      <Card user='Rahul' age={18} img='https://plus.unsplash.com/premium_vector-1727494084468-1d1596d4253d?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>      {/*cant write it as age=18 it should be age={18} */}
      <Card user='Vivek' age={17} img='https://images.unsplash.com/photo-1704089272382-201cf5c1bbbb?q=80&w=808&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/> 
      <Card user='rohan' age={22} img='https://images.unsplash.com/photo-1527430253228-e93688616381?q=80&w=1034&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/> 
      </div>
  )
}
export default App;