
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

        <div className={styles.settingOption}>
          <span className={styles.settingValue}>
            Display tracks in chronological order
          </span>

          <label className={styles.switch}>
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

            <span className={styles.settingSwitch} />
          </label>
        </div>

        <p className={styles.settingDescription}>
          {settings.displayOldestFirst
            ? 'Tracks will be displayed from oldest to newest when loading an album, playlist, or your Liked Songs.'
            : 'Tracks will be displayed from newest to oldest when loading an album, playlist, or your Liked Songs.'}
        </p>

        <p className={styles.settingDescription}>
          Changes apply the next time you load a collection.
        </p>
      </section>

      <section className={styles.settingsSection}>
        <h3>Card presentation</h3>

        <div className={styles.settingOption}>
          <span className={styles.settingValue}>
            Use stacked card presentation
          </span>

          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={settings.cardPresentation === 'stacked'}
              onChange={(event) =>
                onSettingChange(
                  'cardPresentation',
                  event.target.checked ? 'stacked' : 'classic'
                )
              }
            />

            <span className={styles.settingSwitch} />
          </label>
        </div>

        <p className={styles.settingDescription}>
          {settings.cardPresentation === 'stacked'
            ? 'Tracks are displayed as a layered stack of album artwork.'
            : 'Tracks are displayed using the classic single-card layout.'}
        </p>
      </section>

      <section className={styles.settingsSection}>
        <h3>Ambient artwork glow</h3>

        <div className={styles.settingOption}>
          <span className={styles.settingValue}>
            Enable ambient artwork glow
          </span>

          <label className={styles.switch}>
            <input
              type="checkbox"
              checked={settings.ambientGlow}
              onChange={(event) =>
                onSettingChange(
                  'ambientGlow',
                  event.target.checked
                )
              }
            />

            <span className={styles.settingSwitch} />
          </label>
        </div>

        <p className={styles.settingDescription}>
          {settings.ambientGlow
            ? 'The active track artwork creates a soft, blurred glow behind the card.'
            : 'The ambient artwork glow is disabled.'}
        </p>
      </section>
    </Dialog>
  );
}

export default SettingsDialog;
