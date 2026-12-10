'use strict';

/*
 * Small client helpers shared by the mail forms and lists.
 */

import { useEffect, useRef, useState } from 'react';
import loopar from 'loopar';
import { useActions, useDocument } from '@loopar/document';

/** Promise-based server call: resolves the payload, rejects (after the toast) on error. */
export function call(entity?, action?, { name, body, freeze = true }: Record<string, any> = {}) {
  return new Promise<any>((resolve, reject) => {
    loopar.call(entity, action, {
      ...(name ? { query: { name } } : {}),
      ...(body ? { body } : {}),
      freeze,
      success: resolve,
      error: reject,
    });
  });
}

export const confirm = (message?) => new Promise<any>((resolve) => loopar.confirm(message, () => resolve(true)));

function DialogFields({ fields, values }: Record<string, any>) {
  const [state, setState] = useState(() => Object.fromEntries(fields.map((f) => [f.name, f.default ?? ''])));
  useEffect(() => { Object.assign(values, state); }, [state, values]);
  const cls = 'w-full rounded-md border border-input bg-background px-3 py-2 text-sm';
  return (
    <div className="space-y-3">
      {fields.map((f) => (
        <label key={f.name} className="block space-y-1">
          <span className="text-sm font-medium">{f.label}</span>
          <input
            className={cls}
            type={f.type || 'text'}
            autoComplete={f.type === 'password' ? 'new-password' : 'off'}
            value={state[f.name]}
            onChange={(e) => setState((s) => ({ ...s, [f.name]: e.target.value }))}
          />
          {f.help && <span className="block text-xs text-muted-foreground">{f.help}</span>}
        </label>
      ))}
    </div>
  );
}

/**
 * Asks for some values in a dialog. Resolves with { name: value } on OK.
 * fields: [{ name, label, type, default, help }]
 */
export function ask({ title, message, fields = [] }: Record<string, any>) {
  return new Promise<any>((resolve) => {
    const values = Object.fromEntries(fields.map((f) => [f.name, f.default ?? '']));
    loopar.dialog({
      type: 'confirm',
      title,
      content: (
        <div className="space-y-3">
          {message && <p className="text-sm text-muted-foreground">{message}</p>}
          {fields.length > 0 && <DialogFields fields={fields} values={values} />}
        </div>
      ),
      ok: () => resolve({ ...values }),
    });
  });
}

/**
 * App-bar buttons for record actions.
 * actions: [{ key, label, icon?, group?, when?(data), variant? (string | (data) => string), run(name, data) }]
 * variant 'default' = the record's primary action, 'destructive' = danger.
 * Buttons appear in the declared order.
 * A button shows only on a saved record and when `when` returns true.
 */
export function useRecordActions(actions?) {
  const { Document = {} }: Record<string, any> = useDocument() || {};
  const ref = useRef(Document);
  ref.current = Document;

  const data: Record<string, any> = Document.data || {};
  const visible = Document.isNew ? [] : actions.filter((a) => !a.when || a.when(data));

  // The app bar orders actions by key: the index keeps the declared order.
  useActions(Object.fromEntries(visible.map((a, i) => [
    `mail_${String(i).padStart(2, '0')}_${a.key}`,
    (() => {
      const variant = (typeof a.variant === 'function' ? a.variant(data) : a.variant) || 'secondary';
      return {
        label: a.label,
        icon: a.icon,
        group: a.group,
        primary: variant === 'default',
        danger: variant === 'destructive',
        onClick: async () => {
          const D = ref.current;
          try {
            await a.run(D.name || D.data?.name, D.data || {});
          } catch (err) {
            if (err && !err.notify && err.message) console.warn('[mail]', err.message);
          }
        },
      };
    })(),
  ])));

  return { Document, data };
}
