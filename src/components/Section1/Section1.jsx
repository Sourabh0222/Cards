import PropTypes from 'prop-types';
import Navbar from './Navbar'
import Page1Content from './Page1Content'

const Section1 = (props) => {
  return (
    <div className='h-screen w-full '>
        <Navbar />
        <Page1Content users={props.users} />
    </div>
  )
}

Section1.propTypes = {
    users: PropTypes.array.isRequired,
};

export default Section1