package it.lemiescadenze.app;

import android.app.AlarmManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.Settings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Controlla e apre le impostazioni di Android che servono perché le notifiche arrivino:
 * notifiche permesse, sveglie precise e niente risparmio energetico per l'app.
 */
@CapacitorPlugin(name = "Impostazioni")
public class ImpostazioniPlugin extends Plugin {

    private String pacchetto() { return getContext().getPackageName(); }

    @PluginMethod
    public void stato(PluginCall call) {
        Context c = getContext();
        JSObject r = new JSObject();
        r.put("notifiche", NotificationManagerCompat.from(c).areNotificationsEnabled());
        boolean precise = true;
        if (Build.VERSION.SDK_INT >= 31) {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            precise = am != null && am.canScheduleExactAlarms();
        }
        r.put("svegliePrecise", precise);
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        r.put("batteriaLibera", pm != null && pm.isIgnoringBatteryOptimizations(pacchetto()));
        r.put("marca", Build.MANUFACTURER);
        call.resolve(r);
    }

    private void apri(PluginCall call, Intent principale, Intent riserva) {
        try {
            getActivity().startActivity(principale);
        } catch (Exception e) {
            try { getActivity().startActivity(riserva); } catch (Exception e2) { call.reject("Impostazione non trovata"); return; }
        }
        call.resolve();
    }

    private Intent dettagliApp() {
        return new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pacchetto()));
    }

    @PluginMethod
    public void apriNotifiche(PluginCall call) {
        Intent i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
        i.putExtra(Settings.EXTRA_APP_PACKAGE, pacchetto());
        apri(call, i, dettagliApp());
    }

    @PluginMethod
    public void apriSveglie(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 31) {
            apri(call, new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + pacchetto())), dettagliApp());
        } else {
            call.resolve();
        }
    }

    @PluginMethod
    public void apriBatteria(PluginCall call) {
        apri(call,
            new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + pacchetto())),
            new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS));
    }

    // Tiene viva la pagina da stampare finché la stampa non è partita.
    private WebView paginaStampa;

    /** Apre la schermata di stampa di Android con le foto del documento (fronte e/o retro). */
    @PluginMethod
    public void stampa(PluginCall call) {
        String html = call.getString("html", "");
        String nome = call.getString("nome", "Documento");
        getActivity().runOnUiThread(() -> {
            try {
                WebView w = new WebView(getActivity());
                paginaStampa = w;
                w.setWebViewClient(new WebViewClient() {
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        try {
                            PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                            PrintDocumentAdapter adapter = view.createPrintDocumentAdapter(nome);
                            pm.print(nome, adapter, new PrintAttributes.Builder()
                                .setMediaSize(PrintAttributes.MediaSize.ISO_A4).build());
                            call.resolve();
                        } catch (Exception e) {
                            call.reject("Stampa non riuscita");
                        }
                    }
                });
                w.loadDataWithBaseURL(null, html, "text/html", "utf-8", null);
            } catch (Exception e) {
                call.reject("Stampa non riuscita");
            }
        });
    }
}
