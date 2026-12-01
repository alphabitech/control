'use strict';

import { ListLayout } from '@loopar/list';
import { Download, Send } from 'lucide-react';
import { openJobProgress } from '@@components/job-progress';
import { call, confirm } from '../../../client/mail-ui.jsx';

/** Mail Domain list — adds "Import from Migadu" and "Email Connect" for every unconnected domain. */
export default function MailDomainList() {
  const importAll = async () => {
    await confirm('Import every domain, mailbox and alias from Migadu? Existing records are updated; nothing is deleted.');
    await call('Mail Domain', 'importAll').catch(() => null);
  };

  const connectAll = async () => {
    await confirm('Run Email Connect on every domain with a workspace that is not connected yet?');
    const r = await call('Mail Domain', 'emailConnectAll', { freeze: false }).catch(() => null);
    if (r?.job) openJobProgress(r.job, { entity: 'Mail Domain' });
  };

  const actions = {
    importFromMigadu: { label: 'Import from Migadu', icon: Download, onClick: importAll },
    emailConnectAll: { label: 'Email Connect', icon: Send, onClick: connectAll },
  };

  return <ListLayout actions={actions} />;
}
