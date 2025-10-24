/**
 * Migration guide for switching from Context API to Redux
 * 
 * OLD IMPORTS:
 * import { useOrder } from "../../hooks/useOrder";
 * 
 * NEW IMPORTS:
 * import { useOrder } from "../../hooks/useOrderRedux";
 * 
 * FUNCTION MAPPING:
 * 
 * Main Order Flow:
 * - nextStep() -> nextStep() (unchanged)
 * - previousStep() -> previousStep() (unchanged)
 * - goToStep(step) -> goToStep(step) (unchanged)
 * 
 * Item Configuration Flow:
 * - nextStep() -> nextConfigStep() (when in config mode)
 * - previousStep() -> previousConfigStep() (when in config mode)
 * - goToStep(step) -> goToConfigStep(step) (when in config mode)
 * - updateCartItem(index, item) -> updateCurrentItem(partial) (when configuring)
 * 
 * Cart Actions:
 * - addToCart(item) -> addToCart(item) (unchanged)
 * - updateCartItem(index, item) -> updateCartItem(index, item) (unchanged)
 * - removeFromCart(index) -> removeFromCart(index) (unchanged)
 * 
 * New Actions:
 * - startItemConfig(item) -> starts configuration mode
 * - exitItemConfig() -> exits configuration mode
 * - finishItemConfig() -> adds configured item to cart and exits config
 * 
 * State Access:
 * - state.cart -> state.cart (unchanged)
 * - state.currentStep -> state.currentStep (main order)
 * - state.currentConfigStep -> current configuration step
 * - state.isConfiguring -> whether in configuration mode
 * - state.currentItemBeingConfigured -> item being configured
 */

// Example migration for a configuration step:

/* BEFORE:
export default function SomeConfigStep() {
  const { state, previousStep, nextStep, updateCartItem } = useOrder();
  const currentItem = state.cart[state.cart.length - 1];
  
  const handleContinue = () => {
    updateCartItem(state.cart.length - 1, updatedItem);
    nextStep();
  };
  
  return (
    <Button onClick={previousStep}>Back</Button>
    <Button onClick={handleContinue}>Continue</Button>
  );
}
*/

/* AFTER:
export default function SomeConfigStep() {
  const { state, previousConfigStep, nextConfigStep, updateCurrentItem } = useOrder();
  const currentItem = state.currentItemBeingConfigured;
  
  const handleContinue = () => {
    updateCurrentItem(updates);
    nextConfigStep();
  };
  
  return (
    <Button onClick={previousConfigStep}>Back</Button>
    <Button onClick={handleContinue}>Continue</Button>
  );
}
*/