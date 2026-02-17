<?php

function esPrimo($numero) {
    if ($numero < 2) {
        return false;
    } 
    for ($i = 2; $i <= sqrt($numero); $i++) {
        if ($numero % $i == 0) {
            return false;
        }
    }
    return true;
}

function primerosPrimos($n) {
    $primos = [];
    $numero = 2;
    
    while (count($primos) < $n) {
        if (esPrimo($numero)) {
            $primos[] = $numero;
        }
        $numero++;
    }
    return $primos;
}

print_r(primerosPrimos(10));

?>
