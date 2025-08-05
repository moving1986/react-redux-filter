import { useSelector, useDispatch } from 'react-redux';
import { changeWorkField, addWork, updateWork, resetWorkForm, cancelEdit } from '../redux/actionCreators';

const AddWork = () => {
  const { workForm } = useSelector(state => state);
  const dispatch = useDispatch();
  
  const handleChange = evt => {
    const { name, value } = evt.target;
    dispatch(changeWorkField(name, value));
  };
  
  const handleSubmit = evt => {
    evt.preventDefault();
    if (!workForm.name || !workForm.price) {
      alert('Заполните все поля');
      return;
    }
    
    if (workForm.isEditing) {
      dispatch(updateWork(workForm.id, workForm.name, workForm.price));
    } else {
      dispatch(addWork(workForm.name, workForm.price));
    }
    dispatch(resetWorkForm());
  };
  
  const handleCancel = () => {
    dispatch(cancelEdit());
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        name='name' 
        onChange={handleChange} 
        value={workForm.name} 
        placeholder="Название работ"
      />
      <input 
        name='price' 
        onChange={handleChange} 
        value={workForm.price} 
        type="number"
        placeholder="Цена"
      />
      <button type='submit'>Save</button>
      {workForm.isEditing && (
        <button type='button' onClick={handleCancel}>Cancel</button>
      )}
    </form>
  );
}

export default AddWork;