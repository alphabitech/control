'use strict';

import { useRef } from 'react';
import loopar from 'loopar';
import { FormLayout } from '@loopar/form';
import { useActions, useDocument } from '@loopar/document';
import { Rocket } from 'lucide-react';

const publish = (name?) => new Promise<any>((resolve, reject) => {
  loopar.call('Plan', 'publish', { query: { name }, freeze: true, success: resolve, error: reject });
});

/** Plan form — a plan kept in Stripe's test mode can be published to live. */
export default function PlanForm() {
  const { Document = {} }: Record<string, any> = useDocument() || {};
  const ref = useRef(Document);
  ref.current = Document;
  const data: Record<string, any> = Document.data || {};
  const isTest = !Document.isNew && data.mode === 'test';
  // "test:<id>": a test plan seen from a live site, which never offers it.
  const isPreview = isTest && String(data.name || '').startsWith('test:');

  const toLive = () => loopar.confirm(
    `Publish "${data.plan_name}" to live? It is created in Stripe's live mode with this name, limits, features and price, and can be offered to customers. From then on the live plan is edited on its own.`,
    async () => {
      const D = ref.current;
      const r = await publish(D.name || D.data?.name);
      loopar.notify({ message: `${data.plan_name} is now live.`, type: 'success' });
      if (r?.published && r?.listed) loopar.navigate(`/desk/Plan/update?name=${encodeURIComponent(r.published)}`);
    },
  );

  useActions(isTest ? {
    plan_publish: { label: 'Publish to live', icon: Rocket, onClick: (e?) => { e.preventDefault(); toLive(); } },
  } : {});

  return (
    <FormLayout>
      {isPreview && (
        <div className="mt-3 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
          <b>Test mode.</b> This plan lives in Stripe's test mode: customers never see it. Publish it to live when it is ready.
        </div>
      )}
    </FormLayout>
  );
}
