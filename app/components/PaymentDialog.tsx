import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Card, CardContent } from '@/app/components/ui/card';
import { CreditCard, Smartphone, Wallet, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

type PaymentMethod = 'card' | 'mobile_money' | 'paypal';
type MobileMoneyProvider = 'orange' | 'mtn';

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planName: string;
  planPrice: string;
}

export function PaymentDialog({ open, onOpenChange, planName, planPrice }: PaymentDialogProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile_money');
  const [mobileProvider, setMobileProvider] = useState<MobileMoneyProvider>('orange');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVC, setCardCVC] = useState('');
  const [cardName, setCardName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulation du traitement du paiement
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setPaymentSuccess(true);

    // Afficher une notification de succès
    toast.success('Paiement effectué avec succès!', {
      description: `Votre abonnement ${planName} est maintenant actif.`,
    });

    // Fermer le dialogue après 2 secondes
    setTimeout(() => {
      onOpenChange(false);
      setPaymentSuccess(false);
      // Réinitialiser les champs
      resetForm();
    }, 2000);
  };

  const resetForm = () => {
    setCardNumber('');
    setCardExpiry('');
    setCardCVC('');
    setCardName('');
    setPhoneNumber('');
    setPaypalEmail('');
  };

  if (paymentSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl mb-2">Paiement réussi !</h3>
            <p className="text-muted-foreground text-center">
              Votre abonnement au forfait {planName} est maintenant actif.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Finaliser votre abonnement</DialogTitle>
          <DialogDescription>
            Forfait {planName} - {planPrice} FCFA/mois
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handlePayment} className="space-y-6">
          {/* Méthode de paiement */}
          <div className="space-y-4">
            <Label>Méthode de paiement</Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Card
                className={`cursor-pointer transition-all ${
                  paymentMethod === 'mobile_money'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setPaymentMethod('mobile_money')}
              >
                <CardContent className="p-4 text-center">
                  <Smartphone className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm">Mobile Money</p>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${
                  paymentMethod === 'card'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setPaymentMethod('card')}
              >
                <CardContent className="p-4 text-center">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm">Carte bancaire</p>
                </CardContent>
              </Card>

              <Card
                className={`cursor-pointer transition-all ${
                  paymentMethod === 'paypal'
                    ? 'border-primary border-2 bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setPaymentMethod('paypal')}
              >
                <CardContent className="p-4 text-center">
                  <Wallet className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm">PayPal</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Formulaire Mobile Money */}
          {paymentMethod === 'mobile_money' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Opérateur</Label>
                <RadioGroup value={mobileProvider} onValueChange={(value: string) => setMobileProvider(value as MobileMoneyProvider)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="orange" id="orange" />
                    <Label htmlFor="orange" className="cursor-pointer">Orange Money</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mtn" id="mtn" />
                    <Label htmlFor="mtn" className="cursor-pointer">MTN Mobile Money</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Numéro de téléphone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="6 XX XX XX XX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Vous recevrez une notification pour confirmer le paiement
                </p>
              </div>
            </div>
          )}

          {/* Formulaire Carte bancaire */}
          {paymentMethod === 'card' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardName">Nom sur la carte</Label>
                <Input
                  id="cardName"
                  type="text"
                  placeholder="JEAN DUPONT"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardNumber">Numéro de carte</Label>
                <Input
                  id="cardNumber"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  maxLength={19}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Date d'expiration</Label>
                  <Input
                    id="expiry"
                    type="text"
                    placeholder="MM/AA"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    maxLength={5}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input
                    id="cvc"
                    type="text"
                    placeholder="123"
                    value={cardCVC}
                    onChange={(e) => setCardCVC(e.target.value)}
                    maxLength={3}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Formulaire PayPal */}
          {paymentMethod === 'paypal' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="paypalEmail">Email PayPal</Label>
                <Input
                  id="paypalEmail"
                  type="email"
                  placeholder="votre.email@example.com"
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Vous serez redirigé vers PayPal pour finaliser le paiement
                </p>
              </div>
            </div>
          )}

          {/* Résumé du paiement */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Forfait</span>
                <span className="text-sm">{planName}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Fréquence</span>
                <span className="text-sm">Mensuel</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-base">Total</span>
                  <span className="text-xl text-primary">{planPrice} FCFA</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Boutons d'action */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
              disabled={isProcessing}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isProcessing}
            >
              {isProcessing ? 'Traitement en cours...' : 'Payer maintenant'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
