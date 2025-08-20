export const saveConnectionState = (connectorId: string) => {
  try {
    window.localStorage.setItem('lastConnectedWallet', connectorId);
  } catch (error) {
    console.error("Could not save connection state:", error);
  }
};

export const getLastConnectedWallet = (): string | null => {
  try {
    return window.localStorage.getItem('lastConnectedWallet');
  } catch (error) {
    console.error("Could not get last connected wallet:", error);
    return null;
  }
};
