export const changeWorkField = (name, value) => ({
    type: 'CHANGE_WORK_FIELD',
    payload: { name, value }
  });
  
  export const addWork = (name, price) => ({
    type: 'ADD_WORK',
    payload: { name, price }
  });
  
  export const editWork = (id) => ({
    type: 'EDIT_WORK',
    payload: id
  });
  
  export const updateWork = (id, name, price) => ({
    type: 'UPDATE_WORK',
    payload: { id, name, price }
  });
  
  export const removeWork = (id) => ({
    type: 'REMOVE_WORK',
    payload: id
  });
  
  export const resetWorkForm = () => ({
    type: 'RESET_WORK_FORM'
  });
  
  export const cancelEdit = () => ({
    type: 'CANCEL_EDIT'
  });

  export const setFilter = (filterText) => ({
    type: 'SET_FILTER',
    payload: filterText
  });