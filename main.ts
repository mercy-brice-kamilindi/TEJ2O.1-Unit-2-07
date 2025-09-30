/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Mercy
 * Created on: Sep 2025
 * This program is the cookie clicker program
*/

// cookies
let numberOfCookies = 0

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// makes a cookie
input.onButtonPressed(Button.A, function() {
    numberOfCookies = numberOfCookies + 1
    basic.showNumber(numberOfCookies)
    
})
