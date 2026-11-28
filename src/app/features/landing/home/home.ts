import { Component } from '@angular/core';
import { HeroSection } from '../components/hero-section/hero-section';
import { CategoryStrip } from '../components/category-strip/category-strip';

@Component({
  selector: 'app-home',
  imports: [HeroSection,CategoryStrip],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}