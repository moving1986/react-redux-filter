import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/actionCreators';

const WorkFilter = () => {
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();
  
  const handleFilterChange = (e) => {
    dispatch(setFilter(e.target.value));
  };

  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Фильтр по названию..."
        value={filter}
        onChange={handleFilterChange}
      />
    </div>
  );
};

export default WorkFilter;