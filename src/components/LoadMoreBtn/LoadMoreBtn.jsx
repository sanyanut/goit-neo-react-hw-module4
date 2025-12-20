import css from './LoadMoreBtn.module.css'
import PropTypes from 'prop-types';

const LoadMoreBtn = ({onLoadMore}) => {
  return (
    <button className={css.load_more} onClick={onLoadMore}>Load More</button>
  )
}

LoadMoreBtn.propTypes = {
  onLoadMore: PropTypes.func.isRequired
}

export default LoadMoreBtn;