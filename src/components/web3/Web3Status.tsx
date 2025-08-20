import React from 'react';
import { useWeb3React } from '@web3-react/core';
import { Button, Typography, Box } from '@mui/material';
import { getAddChainParameters } from '../../constants/networks';

// Define supported network chain IDs
const SUPPORTED_NETWORKS = [80001]; // Polygon Mumbai (based on current contract configuration)

const Web3Status: React.FC = () => {
  const { chainId, connector } = useWeb3React();

  // Check if current network is supported
  const isSupportedNetwork = chainId ? SUPPORTED_NETWORKS.includes(chainId) : false;

  // Function to switch to a supported network
  const switchToSupportedNetwork = async () => {
    if (!connector) return;

    try {
      // Switch to the first supported network (Polygon Mumbai)
      const targetChainId = SUPPORTED_NETWORKS[0];
      const addChainParameters = getAddChainParameters(targetChainId);
      
      if (typeof addChainParameters === 'number') {
        // Simple chain switch
        await connector.activate(addChainParameters);
      } else {
        // Add chain and switch
        await connector.activate(addChainParameters);
      }
    } catch (error) {
      console.error('Failed to switch network:', error);
    }
  };

  // Don't show anything if not connected or if network is supported
  if (!chainId || isSupportedNetwork) {
    return null;
  }

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'error.main',
        color: 'white',
        padding: 2,
        zIndex: 9999,
        textAlign: 'center',
      }}
    >
      <Typography variant="body1" sx={{ mb: 1 }}>
        ⚠️ You are connected to an unsupported network (Chain ID: {chainId})
      </Typography>
      <Button
        variant="contained"
        color="secondary"
        onClick={switchToSupportedNetwork}
        sx={{
          backgroundColor: 'white',
          color: 'error.main',
          '&:hover': {
            backgroundColor: '#f5f5f5',
          },
        }}
      >
        Switch to Polygon Mumbai
      </Button>
    </Box>
  );
};

export default Web3Status;
