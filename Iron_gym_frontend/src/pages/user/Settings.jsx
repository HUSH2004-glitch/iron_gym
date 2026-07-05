import React, { useState, useEffect } from 'react';
import { Bell, Shield, Moon, Monitor } from 'lucide-react';
import { getSettings, updateSettings } from '../../services/settingsService';
import Card, { CardContent, CardHeader } from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    email_notifications: true,
    push_notifications: true,
    theme_preference: 'dark'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error('Failed to fetch settings:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleToggle = async (key) => {
    const newValue = !settings[key];
    const newSettings = { ...settings, [key]: newValue };
    setSettings(newSettings);
    
    try {
      await updateSettings(newSettings);
      toast.success('Settings updated');
    } catch (error) {
      // Revert if failed
      setSettings(settings);
      console.error('Failed to update settings:', error);
    }
  };

  const handleThemeChange = async (theme) => {
    const newSettings = { ...settings, theme_preference: theme };
    setSettings(newSettings);
    try {
      await updateSettings(newSettings);
      toast.success('Theme preference saved');
    } catch (error) {
      setSettings(settings);
    }
  };

  if (loading) return <Loader />;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h1 className="page-title" style={{ fontFamily: 'var(--font-heading)' }}>Settings</h1>
        <p className="page-subtitle">Manage system preferences and notifications</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* Notifications */}
        <Card>
          <CardHeader style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={20} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', margin: 0 }}>Notifications</h3>
          </CardHeader>
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h4 style={{ fontWeight: 500, marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>Email Notifications</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Receive daily reports and alerts via email.</p>
              </div>
              <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                <input type="checkbox" checked={settings.email_notifications} onChange={() => handleToggle('email_notifications')} style={{ opacity: 0, width: 0, height: 0 }} />
                <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.email_notifications ? 'var(--accent-primary)' : 'var(--bg-elevated)', transition: '.4s', borderRadius: '34px', border: '1px solid var(--border-color)' }}>
                  <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.email_notifications ? '22px' : '2px', bottom: '2px', backgroundColor: settings.email_notifications ? 'var(--bg-main)' : 'var(--text-secondary)', transition: '.4s', borderRadius: '50%' }}></span>
                </span>
              </label>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontWeight: 500, marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>Push Notifications</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Receive real-time alerts in the browser.</p>
              </div>
              <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                <input type="checkbox" checked={settings.push_notifications} onChange={() => handleToggle('push_notifications')} style={{ opacity: 0, width: 0, height: 0 }} />
                <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: settings.push_notifications ? 'var(--accent-primary)' : 'var(--bg-elevated)', transition: '.4s', borderRadius: '34px', border: '1px solid var(--border-color)' }}>
                  <span style={{ position: 'absolute', content: '""', height: '18px', width: '18px', left: settings.push_notifications ? '22px' : '2px', bottom: '2px', backgroundColor: settings.push_notifications ? 'var(--bg-main)' : 'var(--text-secondary)', transition: '.4s', borderRadius: '50%' }}></span>
                </span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Monitor size={20} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', margin: 0 }}>Appearance</h3>
          </CardHeader>
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <h4 style={{ fontWeight: 500, marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Theme Preference</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Button onClick={() => handleThemeChange('light')} variant={settings.theme_preference === 'light' ? 'primary' : 'outline'}>Light</Button>
              <Button onClick={() => handleThemeChange('dark')} variant={settings.theme_preference === 'dark' ? 'primary' : 'outline'} icon={<Moon size={16}/>}>Dark</Button>
              <Button onClick={() => handleThemeChange('system')} variant={settings.theme_preference === 'system' ? 'primary' : 'outline'}>System</Button>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={20} style={{ color: 'var(--status-error)' }} />
            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', margin: 0 }}>Security</h3>
          </CardHeader>
          <CardContent style={{ paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontWeight: 500, marginBottom: '0.25rem', fontFamily: 'var(--font-heading)' }}>Change Password</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Update your password regularly to keep your account secure.</p>
              </div>
              <Button variant="outline">Update Password</Button>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default Settings;
