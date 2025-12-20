import {PuffLoader} from "react-spinners";
import PropTypes from 'prop-types';

const override = {
  display: 'block',
  margin: "0 auto",
  zIndex: '10',
  position: 'relative',
}

const Loader = ({loading}) => {
  return (
    <PuffLoader loading={loading} color="purple" cssOverride={override}/>
  )
}

Loader.propTypes = {
  loading: PropTypes.bool.isRequired,
}


export default Loader;