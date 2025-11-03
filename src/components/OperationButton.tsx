import { ACTIONS } from "./CalculatorDisplay";

// Define the props for this component
type OperationButtonProps = {
  operation: string;
  dispatch: React.Dispatch<any>; // We can improve this later with proper Action type
};

export default function OperationButton({ dispatch, operation }: OperationButtonProps) {
  return (
    <button
      onClick={() =>
        dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation } })
      }
    >
      {operation}
    </button>
  );
}
