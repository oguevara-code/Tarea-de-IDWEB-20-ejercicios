class CuentaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto) {
        this.saldo = this.saldo + monto;
        console.log("Depósito exitoso. Nuevo saldo:", this.saldo);
    }

    retirar(monto) {
        if (monto > this.saldo) {
            console.log("No hay suficiente saldo :(");
        } else {
            this.saldo = this.saldo - monto;
            console.log("Retiro exitoso. Nuevo saldo:", this.saldo);
        }
    }
}

let cuenta1 = new CuentaBancaria("Omar", 100);
cuenta1.depositar(50);
cuenta1.retirar(30);
cuenta1.retirar(200);