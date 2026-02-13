
import PropTypes from 'prop-types';
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='pb-16 pt-6  flex items-center gap-10 h-[90vh]  px-18'>
        <LeftContent />
        <RightContent users={props.users}  />
    </div>
  )
}

Page1Content.propTypes = {
    users: PropTypes.array.isRequired,
};

export default Page1Content