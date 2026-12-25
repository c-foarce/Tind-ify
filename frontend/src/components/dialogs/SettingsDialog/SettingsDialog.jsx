
import Dialog from '../../Dialog/Dialog';
import styles from './SettingsDialog.module.css';

function SettingsDialog({
  settings,
  onSettingChange,
  onClose,
  returnFocusRef,
}) {
  return (
    <Dialog
      title="Settings"
      onClose={onClose}
      returnFocusRef={returnFocusRef}
      closeLabel="Close settings"
      className={styles.settingsDialog}
    >
      <section className={styles.settingsSection}>
        <h3>Track order</h3>

        <label className={styles.settingOption}>
          <input
            type="checkbox"
            checked={settings.displayOldestFirst}
            onChange={(event) =>
              onSettingChange(
                'displayOldestFirst',
                event.target.checked
              )
            }
          />

          <span>Display oldest tracks first</span>
        </label>

        <p className={styles.settingDescription}>
          When enabled, tracks will be displayed from oldest to newest
          when loading an album, playlist, or your Liked Songs.
        </p>
      </section>
    </Dialog>
  );
}

export default SettingsDialog;
