import { nanoid } from "nanoid";
const initialState = {
  workList: [
    { id: nanoid(), name: "Замена стекла", price: 21000 },
    { id: nanoid(), name: "Замена КПП", price: 25000 },
    { id: nanoid(), name: "Ремонт ДВС", price: 50000 },
    { id: nanoid(), name: "Замена стоек", price: 10000 },
  ],
  workForm: {
    id: "",
    name: "",
    price: "",
    isEditing: false,
  },
  filter: "",
};

function rootReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_WORK":
      return {
        ...state,
        workList: [
          ...state.workList,
          {
            id: nanoid(),
            name: action.payload.name,
            price: action.payload.price,
          },
        ],
      };

    case "EDIT_WORK":
      const itemToEdit = state.workList.find(
        (item) => item.id === action.payload
      );
      return {
        ...state,
        workForm: {
          ...itemToEdit,
          isEditing: true,
        },
      };

    case "UPDATE_WORK":
      return {
        ...state,
        workList: state.workList.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                name: action.payload.name,
                price: action.payload.price,
              }
            : item
        ),
        workForm: {
          id: "",
          name: "",
          price: "",
          isEditing: false,
        },
      };

    case "REMOVE_WORK":
      return {
        ...state,
        workList: state.workList.filter((item) => item.id !== action.payload),
        workForm:
          state.workForm.id === action.payload
            ? { id: "", name: "", price: "", isEditing: false }
            : state.workForm,
      };

    case "CHANGE_WORK_FIELD":
      return {
        ...state,
        workForm: {
          ...state.workForm,
          [action.payload.name]: action.payload.value,
        },
      };

    case "RESET_WORK_FORM":
      return {
        ...state,
        workForm: {
          id: "",
          name: "",
          price: "",
          isEditing: false,
        },
      };

    case "CANCEL_EDIT":
      return {
        ...state,
        workForm: {
          id: "",
          name: "",
          price: "",
          isEditing: false,
        },
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

export default rootReducer;
