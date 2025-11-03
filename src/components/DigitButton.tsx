import { ACTIONS } from "./CalculatorDisplay";

// Define props for the component
type DigitButtonProps = {
  digit: string;
  dispatch: React.Dispatch<any>; // Can later be replaced with the typed Action from reducer
};

export default function DigitButton({ dispatch, digit }: DigitButtonProps) {
  return (
    <button
      onClick={() =>
        dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit } })
      }
    >
      {digit}
    </button>
  );
}
