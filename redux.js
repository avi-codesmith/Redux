const redux = require("redux"); // 1.Import redux

const counterReducer = (state = { counter: 0 }, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
    }; // - It can return datatype but generally it return an js obect directly if we dont want add any check
  }
  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    }; // - It can return datatype but generally it return an js obect directly if we dont want add any check
  }
  return state; // return unchanged state for unknown actions
}; // 3.Pass the reducer function as a parameter in createStore

const store = redux.createStore(counterReducer); // 2.Create store by redux.createStore(), // createStore is deprecated; ignoring for now, will learn Redux Toolkit later

// console.log(store.getState());

const counterSubscriber = () => {
  const latestState = store.getState(); // Redux calls this function after every dispatch
  console.log(latestState);
}; // 4.Add a subscriber function

store.subscribe(counterSubscriber); // 5. Add a subscriber

store.dispatch({ type: "increment" });
store.dispatch({ type: "decrement" }); // 6. this dispatch causes the counterSubscriber() to run again

// const counterReducer2 = (state, action) => {
//   return {
//     counter: state.counter + 1,
//   };
// };

// const store2 = redux.createStore(counterReducer2);

// const counterSubscriber2 = () => {
//   const latestState2 = store2.getState();
//   console.log(latestState2);
// };

// store2.subscribe(counterSubscriber2)
