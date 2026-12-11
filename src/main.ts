import './styles/main.css';
import './styles/screens.css';
import { profileStore } from './data/profile';
import { PokeTacticsApp } from './ui/app';
import {
  AppScreen,
  mountLoginScreen,
  mountModeHubScreen,
  mountPokedexScreen,
  mountTrainerStudioScreen,
} from './ui/screens';

const root = document.getElementById('app');

if (root) {
  let activeGame: PokeTacticsApp | null = null;
  let activeCleanup: (() => void) | null = null;

  const navigate = (screen: AppScreen) => {
    if (activeGame) {
      activeGame.destroy();
      activeGame = null;
    }
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    root.innerHTML = '';

    if (screen === 'login') {
      mountLoginScreen(root, { goTo: navigate });
    } else if (screen === 'hub') {
      activeCleanup = mountModeHubScreen(root, { goTo: navigate });
    } else if (screen === 'trainer') {
      activeCleanup = mountTrainerStudioScreen(root, { goTo: navigate });
    } else if (screen === 'pokedex') {
      mountPokedexScreen(root, { goTo: navigate });
    } else if (screen === 'game') {
      activeGame = new PokeTacticsApp(root, () => navigate('hub'));
    }
  };

  // Start at Mode Hub if a saved trainer session exists, otherwise always open on Login!
  const initialScreen: AppScreen = profileStore.currentAccount ? 'hub' : 'login';
  navigate(initialScreen);
}
