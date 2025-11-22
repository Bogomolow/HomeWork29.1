import { INCREMENT, DECREMENT } from "./actions";

export const count = { counter: 0 };

export default function counter(state = count, action) {
    switch(action.type) {
        case INCREMENT:
            return { counter: state.counter + 1 };
        case DECREMENT:
            return { counter: state.counter - 1 };
        default:
            return state;
    }
}